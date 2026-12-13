
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

interface ESPNTeam {
    id: string;
    displayName: string;
    logo?: string;
}

interface ESPNCompetitor {
    homeAway: 'home' | 'away';
    score?: string;
    team: ESPNTeam;
}

interface ESPNEvent {
    id: string;
    name: string;
    date: string;
    competitions?: {
        competitors?: ESPNCompetitor[];
        venue?: {
            fullName?: string;
        };
    }[];
    status?: {
        type?: {
            description?: string;
            detail?: string;
            completed?: boolean;
        };
    };
}

interface ESPNScoreboardResponse {
    events?: ESPNEvent[];
}

export interface SportsEvent {
    id: string;
    name: string;
    date: string;
    homeTeam: string;
    awayTeam: string;
    homeLogo: string | null;
    awayLogo: string | null;
    homeScore: string;
    awayScore: string;
    status: string;
    completed: boolean;
    venue: string;
}

export interface EventDetailsResponse {
    header?: {
        competitions?: {
            competitors?: ESPNCompetitor[];
            venue?: {
                fullName?: string;
            };
        }[];
    };
    gameInfo?: {
        venue?: {
            fullName?: string;
        };
    };
    boxscore?: unknown;
    article?: unknown;
}

function mapEvent(event: ESPNEvent): SportsEvent | null {
    const competitors = event.competitions?.[0]?.competitors ?? [];

    const home = competitors.find(
        (competitor) => competitor.homeAway === 'home',
    );

    const away = competitors.find(
        (competitor) => competitor.homeAway === 'away',
    );

    if (!home || !away) {
        return null;
    }

    return {
        id: event.id,
        name: event.name,
        date: event.date,
        homeTeam: home.team.displayName,
        awayTeam: away.team.displayName,
        homeLogo: home.team.logo ?? null,
        awayLogo: away.team.logo ?? null,
        homeScore: home.score ?? '-',
        awayScore: away.score ?? '-',
        status: event.status?.type?.detail
            ?? event.status?.type?.description
            ?? 'Scheduled',
        completed: event.status?.type?.completed ?? false,
        venue: event.competitions?.[0]?.venue?.fullName ?? 'Venue unavailable',
    };
}

export const sportsApi = createApi({
    reducerPath: 'sportsApi',
    baseQuery: fetchBaseQuery({
        baseUrl:
            'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/',
    }),
    endpoints: (builder) => ({
        getEvents: builder.query<SportsEvent[], void>({
            query: () => ({
                url: 'scoreboard',
                params: {
                    dates: new Date().getFullYear().toString(),
                    limit: 500,
                },
            }),
            transformResponse: (response: ESPNScoreboardResponse) =>
                (response.events ?? [])
                    .map(mapEvent)
                    .filter((event): event is SportsEvent => event !== null)
                    .sort(
                        (a, b) =>
                            new Date(a.date).getTime() -
                            new Date(b.date).getTime(),
                    ),
        }),

        getEventDetails: builder.query<EventDetailsResponse, string>({
            query: (eventId) => ({
                url: 'summary',
                params: {
                    event: eventId,
                },
            }),
        }),
    }),
});

export const {
    useGetEventsQuery,
    useGetEventDetailsQuery,
} = sportsApi;
