const axios = require('axios');

const rapidAPIClient = axios.create({
  baseURL: 'https://api-formula-1.p.rapidapi.com',
  headers: {
    'x-rapidapi-key': process.env.RAPIDAPI_KEY,
    'x-rapidapi-host': process.env.RAPIDAPI_HOST,
  },
});

// Get drivers
const getDrivers = async () => {
  try {
    const response = await rapidAPIClient.get('/drivers');
    return response.data.response;
  } catch (error) {
    console.error('Error fetching drivers:', error.message);
    throw new Error('Failed to fetch drivers from RapidAPI');
  }
};

// Get driver by ID with stats
const getDriverStats = async (driverId) => {
  try {
    const response = await rapidAPIClient.get(`/drivers?id=${driverId}`);
    return response.data.response[0];
  } catch (error) {
    console.error('Error fetching driver stats:', error.message);
    throw new Error('Failed to fetch driver stats');
  }
};

// Get current season standings
const getStandings = async (season = new Date().getFullYear()) => {
  try {
    const response = await rapidAPIClient.get(
      `/rankings/drivers?season=${season}`
    );
    return response.data.response;
  } catch (error) {
    console.error('Error fetching standings:', error.message);
    throw new Error('Failed to fetch standings');
  }
};

// Get teams
const getTeams = async () => {
  try {
    const response = await rapidAPIClient.get('/teams');
    return response.data.response;
  } catch (error) {
    console.error('Error fetching teams:', error.message);
    throw new Error('Failed to fetch teams');
  }
};

// Get races/calendar
const getRaceCalendar = async (season = new Date().getFullYear()) => {
  try {
    const response = await rapidAPIClient.get(`/races?season=${season}`);
    return response.data.response;
  } catch (error) {
    console.error('Error fetching calendar:', error.message);
    throw new Error('Failed to fetch calendar');
  }
};

// Get news/articles (if available in RapidAPI)
const getF1News = async () => {
  try {
    // Most RapidAPI F1 endpoints don't have direct news
    // This is a fallback - you might need to use a different news API
    const response = await rapidAPIClient.get('/news');
    return response.data.response;
  } catch (error) {
    console.error('Using mock news data:', error.message);
    // Return mock data if API fails
    return getMockNews();
  }
};

// Mock news data for demo
const getMockNews = () => [
  {
    id: '1',
    title: 'Hamilton Dominates Monaco Grand Prix',
    source: 'F1 Official',
    date: new Date().toISOString().split('T')[0],
    content:
      'Lewis Hamilton secured a dominant victory at the Monaco Grand Prix, earning his third consecutive win of the season.',
  },
  {
    id: '2',
    title: 'New Safety Regulations Announced',
    source: 'FIA News',
    date: new Date().toISOString().split('T')[0],
    content:
      'The FIA has announced new safety regulations for the 2026 season, focusing on improved driver protection.',
  },
  {
    id: '3',
    title: 'McLaren Team Principal Comments on Upgrades',
    source: 'McLaren',
    date: new Date().toISOString().split('T')[0],
    content:
      'McLaren team principal discusses the latest aerodynamic upgrades and their impact on performance.',
  },
];

module.exports = {
  getDrivers,
  getDriverStats,
  getStandings,
  getTeams,
  getRaceCalendar,
  getF1News,
};
