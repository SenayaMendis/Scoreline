
import favouritesReducer, {
  addFavourite,
  removeFavourite,
} from '../src/features/favourites/favouritesSlice';

import authReducer, {
  logout,
} from '../src/features/auth/authSlice';

import type { SportsEvent } from '../src/features/sports/sportsApi';

const sampleEvent: SportsEvent = {
  id: '123',
  name: 'Arsenal vs Chelsea',
  date: '2026-12-13T15:00:00Z',
  homeTeam: 'Arsenal',
  awayTeam: 'Chelsea',
  homeLogo: null,
  awayLogo: null,
  homeScore: '-',
  awayScore: '-',
  status: 'Scheduled',
  completed: false,
  venue: 'Emirates Stadium',
};

describe('Scoreline Redux tests', () => {
  test('adds an event to favourites', () => {
    const state = favouritesReducer(
        undefined,
        addFavourite(sampleEvent),
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe('123');
  });

  test('removes an event from favourites', () => {
    const initialState = favouritesReducer(
        undefined,
        addFavourite(sampleEvent),
    );

    const state = favouritesReducer(
        initialState,
        removeFavourite('123'),
    );

    expect(state.items).toHaveLength(0);
  });

  test('clears the authentication session on logout', () => {
    const authenticatedState = {
      token: 'test-token',
      user: {
        id: 1,
        username: 'emilys',
        firstName: 'Emily',
        lastName: 'Johnson',
      },
      loading: false,
      error: null,
    };

    const state = authReducer(authenticatedState, logout());

    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
  });
});
