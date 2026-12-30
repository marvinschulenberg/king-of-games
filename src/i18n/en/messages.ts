export default {
  base: {
    dialog: {
      ok: 'Ok',
      cancel: 'Cancel',
      close: 'Close',
      login: 'Login',
    },
    game: {
      games_played: '{count} games | {count} Game | {count} Games',
    },
    player: {
      games_played: '{count} Games | {count} Game | {count} Games',
      games_won: '{count} Wins | {count} Win | {count} Wins',
      winrate: '{count}% Win rate',
      placement: '#{count}',
      king_of_games: 'King of games',
    },
    search_input: {
      placeholder: 'Search...',
    },
  },
  duration: {
    today: 'Today',
    day: '{count} days ago | {count} day ago | {count} days ago',
    week: '{count} weeks ago | {count} week ago | {count} weeks ago',
    month: '{count} months ago | {count} month ago | {count} months ago',
    year: '{count} years ago | {count} year ago | {count} years ago',
  },
  game: {
    dialog: {
      add: {
        title: 'New Game',
        name: 'Name',
        name_hint: 'Unique name used for identifaktion.',
        display_name: 'Display name',
        score: 'Score',
        score_hint: 'Is the game using a score?',
      },
    },
    achievement: {
      max_wins_player: 'Most wins',
      max_winrate_player: 'Highest winrate',
      max_avg_score_player: 'Highest average score',
      max_avg_placement_player: 'Highest average placement',
    },
    game_session: {
      all: 'All games',
      played_at: 'Played at',
      players: 'Players',
      winners: 'Winners',
      score: 'Score',
    },
  },
  game_session: {
    dialog: {
      add: {
        title: 'New game',
        played_at: 'Played at',
        players: 'Players',
        evaluation: 'Evaluation',
      },
    },
  },
  layout: {
    dashboard: 'Dashboard',
    player: 'Players',
    game: 'Games',
    ranking: 'Ranking',
  },
  login: {
    dialog: {
      title: 'Login',
      email: 'Email',
      password: 'Password',
    },
  },
  player: {
    dialog: {
      add: {
        title: 'New player',
        name: 'Name',
        name_hint: 'Unique name used for identifaktion.',
        display_name: 'Display name',
      },
    },
    achievement: {
      max_played_game: 'Most played',
      max_wins_game: 'Most won',
      max_winrate_game: 'Highest winrate',
    },
    game_session: {
      all: 'All games',
      played_at: 'Played at',
      game: 'Game',
      score: 'Score',
      placement: 'Placement',
    },
  },
  ranking: {
    year_all: 'All',
    max_winrate: 'Highest winrate',
    max_avg_placement: 'Highest average placement',
    max_games_won: 'Most won',
    max_games_played: 'Most played',
  },
  validator: {
    required: 'Required.',
    email: 'Invalid email.',
    whitespace: 'No white spaces allowed.',
    unique: 'Must be unique.',
  },
}
