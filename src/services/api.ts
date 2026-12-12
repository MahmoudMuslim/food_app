import { default as axios, AxiosInstance } from 'axios';

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  type: string;
}

/**
 * Axios client pointed at the GitHub API.
 * Executes a GET request to https://api.github.com/users/1 via fetchGitHubUser(1).
 */
const api: AxiosInstance = axios.create({
  baseURL: 'https://api.github.com',
  timeout: 10000,
  headers: { Accept: 'application/vnd.github.v3+json' },
});

/**
 * Fetch a GitHub user by id. GET /users/:id.
 */
export const fetchGitHubUser = async (userId: number): Promise<GitHubUser> => {
  const response = await api.get<GitHubUser>(`/users/${userId}`);
  return response.data;
};

export default api;
