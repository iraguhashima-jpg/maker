const Analytics = require('../models/Analytics');
const Project = require('../models/Project');

// @desc    Get user analytics
// @route   GET /api/analytics/user
// @access  Private
exports.getUserAnalytics = async (req, res, next) => {
  try {
    const analytics = await Analytics.find({ user: req.user.id })
      .sort('-timestamp')
      .limit(50)
      .populate('projectId', 'name industry');

    const projects = await Project.find({ user: req.user.id });
    const completedProjects = projects.filter(p => p.status === 'completed').length;
    const totalProjects = projects.length;

    res.status(200).json({
      success: true,
      data: {
        totalProjects,
        completedProjects,
        completionRate: totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0,
        recentActivity: analytics,
        projectsByIndustry: getProjectsByIndustry(projects),
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get overall stats
// @route   GET /api/analytics/stats
// @access  Private
exports.getOverallStats = async (req, res, next) => {
  try {
    const projects = await Project.find({ user: req.user.id });
    const industries = [...new Set(projects.map(p => p.industry))];
    
    const stats = {
      totalProjects: projects.length,
      completedProjects: projects.filter(p => p.status === 'completed').length,
      averageHealthScore: calculateAverageHealthScore(projects),
      topIndustry: getTopIndustry(projects),
      projectsLast30Days: projects.filter(p => {
        const daysDiff = (Date.now() - new Date(p.createdAt)) / (1000 * 60 * 60 * 24);
        return daysDiff <= 30;
      }).length,
    };

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (err) {
    next(err);
  }
};

// Helper functions
const getProjectsByIndustry = (projects) => {
  const industryCount = {};
  projects.forEach(project => {
    industryCount[project.industry] = (industryCount[project.industry] || 0) + 1;
  });
  return industryCount;
};

const calculateAverageHealthScore = (projects) => {
  const scores = projects.filter(p => p.generatedResults?.healthScore).map(p => p.generatedResults.healthScore);
  if (scores.length === 0) return 0;
  return scores.reduce((a, b) => a + b, 0) / scores.length;
};

const getTopIndustry = (projects) => {
  const industryCount = {};
  projects.forEach(project => {
    industryCount[project.industry] = (industryCount[project.industry] || 0) + 1;
  });
  const top = Object.entries(industryCount).sort((a, b) => b[1] - a[1])[0];
  return top ? top[0] : null;
};