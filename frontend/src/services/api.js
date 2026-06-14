// Local storage API service
const STORAGE_KEYS = {
  USERS: 'startup_users',
  CURRENT_USER: 'current_user',
  PROJECTS: 'startup_projects'
};

class ApiService {
  constructor() {
    this.initStorage();
  }

  initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify([]));
    }
  }

  // Auth methods
  async register(userData) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const existing = users.find(u => u.email === userData.email);
    if (existing) {
      throw new Error('User already exists');
    }
    
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    
    const token = `token_${newUser.id}`;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({ user: newUser, token }));
    
    return { success: true, token, user: newUser };
  }

  async login(credentials) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    const token = `token_${user.id}`;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({ user, token }));
    
    return { success: true, token, user };
  }

  async getMe() {
    const current = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!current) {
      throw new Error('Not authenticated');
    }
    const { user } = JSON.parse(current);
    return { success: true, data: user };
  }

  async updateProfile(profileData) {
    const current = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!current) {
      throw new Error('Not authenticated');
    }
    const { user, token } = JSON.parse(current);
    const updatedUser = { ...user, ...profileData };
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify({ user: updatedUser, token }));
    
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    
    return { success: true, data: updatedUser };
  }

  // Projects methods
  async getProjects() {
    const current = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!current) {
      throw new Error('Not authenticated');
    }
    const { user } = JSON.parse(current);
    const allProjects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS));
    const userProjects = allProjects.filter(p => p.userId === user.id);
    return { success: true, data: userProjects };
  }

  async createProject(projectData) {
    const current = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!current) {
      throw new Error('Not authenticated');
    }
    const { user } = JSON.parse(current);
    const allProjects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS));
    
    const newProject = {
      id: Date.now(),
      userId: user.id,
      ...projectData,
      createdAt: new Date().toISOString(),
      status: 'draft',
      progress: 0
    };
    allProjects.push(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(allProjects));
    
    return { success: true, data: newProject };
  }

  async updateProject(id, projectData) {
    const allProjects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS));
    const index = allProjects.findIndex(p => p.id === parseInt(id));
    if (index !== -1) {
      allProjects[index] = { ...allProjects[index], ...projectData };
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(allProjects));
      return { success: true, data: allProjects[index] };
    }
    throw new Error('Project not found');
  }

  async deleteProject(id) {
    const allProjects = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS));
    const filtered = allProjects.filter(p => p.id !== parseInt(id));
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filtered));
    return { success: true };
  }

  async saveResults(id, results) {
    return this.updateProject(id, { 
      generatedData: results, 
      status: 'completed', 
      progress: 100 
    });
  }

  async generateBusinessPlan(data) {
    // This is handled in the frontend with the businessGenerator
    return { success: true, data: {} };
  }

  logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  isAuthenticated() {
    return !!localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  }
}

export default new ApiService();