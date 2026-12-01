import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const githubStatsQuery = `
  query GitHubStats($login: String!) {
    user(login: $login) {
      repositories(privacy: PUBLIC) { totalCount }
      followers { totalCount }
      contributionsCollection {
        contributionCalendar { totalContributions }
      }
    }
  }
`

function githubStats(token) {
  return {
    name: 'github-stats',
    configureServer(server) {
      server.middlewares.use('/api/github-stats', async (request, response) => {
        response.setHeader('Content-Type', 'application/json')

        if (request.method !== 'GET') {
          response.statusCode = 405
          response.end(JSON.stringify({ message: 'Method not allowed.' }))
          return
        }

        if (!token) {
          response.statusCode = 503
          response.end(JSON.stringify({ message: 'Add GITHUB_TOKEN to your local .env file, then restart the dev server.' }))
          return
        }

        try {
          const githubResponse = await fetch('https://api.github.com/graphql', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: githubStatsQuery, variables: { login: 'alifarhan7974' } }),
          })
          const result = await githubResponse.json()

          if (!githubResponse.ok || result.errors || !result.data?.user) {
            throw new Error(result.errors?.[0]?.message || 'GitHub did not return profile data.')
          }

          const { user } = result.data
          response.setHeader('Cache-Control', 'no-store')
          response.end(JSON.stringify({
            contributions: user.contributionsCollection.contributionCalendar.totalContributions,
            publicRepos: user.repositories.totalCount,
            followers: user.followers.totalCount,
          }))
        } catch (error) {
          response.statusCode = 502
          response.end(JSON.stringify({ message: error.message || 'Unable to fetch GitHub stats.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), githubStats(env.GITHUB_TOKEN)],
  }
})
