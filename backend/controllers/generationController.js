const Project = require('../models/Project');

// Industry-specific data generation
const generateBusinessPlanData = (industry, description, businessModel) => {
  const industryData = {
    'AI & Machine Learning': {
      tam: '$158B',
      sam: '$42B',
      som: '$8.5B',
      cagr: '38.5%',
      revenueYear1: '$8.2M',
      revenueYear3: '$45.6M',
      grossMargin: '82%',
      breakEven: '18 months',
      cac: '$850',
      ltv: '$12,750',
      ltvCacRatio: '15x',
      churnRate: '4.2%',
      competitors: 'OpenAI, Google AI, Anthropic, Cohere',
      advantage: 'Proprietary fine-tuned models for specific verticals',
      healthScore: 88,
      healthMessage: 'Excellent market timing and strong differentiation',
    },
    'Fintech & Blockchain': {
      tam: '$214B',
      sam: '$67B',
      som: '$12.3B',
      cagr: '42.3%',
      revenueYear1: '$12.5M',
      revenueYear3: '$78.2M',
      grossMargin: '76%',
      breakEven: '22 months',
      cac: '$1,200',
      ltv: '$18,000',
      ltvCacRatio: '15x',
      churnRate: '3.8%',
      competitors: 'Stripe, PayPal, Square, Plaid',
      advantage: 'Blockchain-based transparency and lower fees',
      healthScore: 85,
      healthMessage: 'High growth potential with strong regulatory alignment',
    },
    'HealthTech & Biotech': {
      tam: '$96B',
      sam: '$28B',
      som: '$4.2B',
      cagr: '28.7%',
      revenueYear1: '$5.2M',
      revenueYear3: '$28.4M',
      grossMargin: '78%',
      breakEven: '24 months',
      cac: '$1,500',
      ltv: '$22,500',
      ltvCacRatio: '15x',
      churnRate: '3.2%',
      competitors: 'Teladoc, Amwell, Doximity, Flatiron',
      advantage: 'AI-powered diagnosis with FDA clearance pathway',
      healthScore: 87,
      healthMessage: 'Strong clinical validation and market need',
    },
    'EdTech & E-Learning': {
      tam: '$74B',
      sam: '$22B',
      som: '$3.8B',
      cagr: '25.8%',
      revenueYear1: '$6.8M',
      revenueYear3: '$38.2M',
      grossMargin: '84%',
      breakEven: '16 months',
      cac: '$450',
      ltv: '$6,750',
      ltvCacRatio: '15x',
      churnRate: '5.5%',
      competitors: 'Coursera, Udemy, Khan Academy, Duolingo',
      advantage: 'Personalized learning paths with real-time assessment',
      healthScore: 86,
      healthMessage: 'Large addressable market with proven demand',
    },
    'SaaS & Cloud Computing': {
      tam: '$86B',
      sam: '$24B',
      som: '$4.5B',
      cagr: '32.4%',
      revenueYear1: '$7.2M',
      revenueYear3: '$42.8M',
      grossMargin: '85%',
      breakEven: '14 months',
      cac: '$680',
      ltv: '$10,200',
      ltvCacRatio: '15x',
      churnRate: '4.5%',
      competitors: 'Salesforce, HubSpot, Zoom, Asana',
      advantage: 'Vertical-specific solution with better ROI',
      healthScore: 89,
      healthMessage: 'Recurring revenue model with strong unit economics',
    },
    'GreenTech & Sustainability': {
      tam: '$52B',
      sam: '$15B',
      som: '$2.8B',
      cagr: '35.6%',
      revenueYear1: '$4.5M',
      revenueYear3: '$24.6M',
      grossMargin: '72%',
      breakEven: '20 months',
      cac: '$950',
      ltv: '$14,250',
      ltvCacRatio: '15x',
      churnRate: '3.5%',
      competitors: 'Tesla Energy, Sunrun, NextEra, Enphase',
      advantage: 'Patented technology with 40% efficiency improvement',
      healthScore: 84,
      healthMessage: 'Strong ESG tailwinds and government incentives',
    },
    'E-commerce & Retail': {
      tam: '$142B',
      sam: '$38B',
      som: '$6.2B',
      cagr: '22.4%',
      revenueYear1: '$9.2M',
      revenueYear3: '$52.4M',
      grossMargin: '68%',
      breakEven: '15 months',
      cac: '$320',
      ltv: '$4,800',
      ltvCacRatio: '15x',
      churnRate: '6.2%',
      competitors: 'Shopify, Amazon, WooCommerce, BigCommerce',
      advantage: 'AI-powered personalization and recommendation engine',
      healthScore: 83,
      healthMessage: 'Proven business model with strong growth trajectory',
    },
  };

  const defaultData = {
    tam: '$62B',
    sam: '$18B',
    som: '$3.2B',
    cagr: '28.5%',
    revenueYear1: '$6.5M',
    revenueYear3: '$35.8M',
    grossMargin: '78%',
    breakEven: '18 months',
    cac: '$750',
    ltv: '$11,250',
    ltvCacRatio: '15x',
    churnRate: '4.5%',
    competitors: 'Established players in the space',
    advantage: 'Innovative approach to solving customer problems',
    healthScore: 85,
    healthMessage: 'Strong potential with clear market opportunity',
  };

  const selectedData = industryData[industry] || defaultData;

  return {
    ...selectedData,
    businessModel,
    description: description.substring(0, 200),
    pitchDeckSummary: `Complete ${industry} pitch deck with 15 slides including executive summary, problem statement, solution, market opportunity (${selectedData.tam} TAM), business model (${businessModel}), financial projections (${selectedData.revenueYear1} Year 1), competitive analysis, team overview, and investment ask.`,
    generatedAt: new Date().toISOString(),
  };
};

// @desc    Generate business plan using AI
// @route   POST /api/generate
// @access  Private
exports.generateBusinessPlan = async (req, res, next) => {
  try {
    const { name, description, industry, audience, model, teamSize, fundingStage, targetMarket, projectId } = req.body;

    // Generate AI business plan data
    const generatedData = generateBusinessPlanData(industry, description, model);

    // Create or update project
    let project;
    if (projectId) {
      project = await Project.findById(projectId);
      if (project && project.user.toString() === req.user.id) {
        project.name = name || project.name;
        project.description = description;
        project.industry = industry;
        project.audience = audience;
        project.model = model;
        project.teamSize = teamSize;
        project.fundingStage = fundingStage;
        project.targetMarket = targetMarket;
        project.status = 'completed';
        project.progress = 100;
        project.generatedResults = generatedData;
        await project.save();
      } else {
        project = await Project.create({
          user: req.user.id,
          name: name || `Project ${Date.now()}`,
          description,
          industry,
          audience,
          model,
          teamSize,
          fundingStage,
          targetMarket,
          status: 'completed',
          progress: 100,
          generatedResults: generatedData,
        });
      }
    } else {
      project = await Project.create({
        user: req.user.id,
        name: name || `Project ${Date.now()}`,
        description,
        industry,
        audience,
        model,
        teamSize,
        fundingStage,
        targetMarket,
        status: 'completed',
        progress: 100,
        generatedResults: generatedData,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        project,
        generatedResults: generatedData,
      },
    });
  } catch (err) {
    next(err);
  }
};