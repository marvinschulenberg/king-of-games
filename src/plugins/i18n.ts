import { createI18n, type IntlDateTimeFormats } from 'vue-i18n'

const messages = {
  en: {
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
  },
  de: {
    base: {
      dialog: {
        ok: 'Ok',
        cancel: 'Abbrechen',
        close: 'Schliessen',
        login: 'Anmelden',
      },
      game: {
        games_played: '{count} Spiele | {count} Spiel | {count} Spiele',
      },
      player: {
        games_played: '{count} Spiele | {count} Spiel | {count} Spiele',
        games_won: '{count} Siege | {count} Sieg | {count} Siege',
        winrate: '{count}% Gewinnrate',
        placement: '#{count}',
        king_of_games: 'Spielekönig',
      },
      search_input: {
        placeholder: 'Suchen...',
      },
    },
    duration: {
      today: 'Heute',
      day: 'vor {count} Tagen | vor {count} Tag | vor {count} Tagen',
      week: 'vor {count} Wochen | vor {count} Woche | vor {count} Wochen',
      month: 'vor {count} Monaten | vor {count} Monat | vor {count} Monaten',
      year: 'vor {count} Jahren | vor {count} Jahr | vor {count} Jahren',
    },
    game: {
      dialog: {
        add: {
          title: 'Neues Spiel',
          name: 'Name',
          name_hint: 'Einzigartiger Name, der für die Identifizierung genutzt wird.',
          display_name: 'Anzeigename',
          score: 'Punktestand',
          score_hint: 'Verwendet das Spiel einen Punktestand?',
        },
      },
      achievement: {
        max_wins_player: 'Meiste Siege',
        max_winrate_player: 'Höchste Gewinnrate',
        max_avg_score_player: 'Höchster Punktedurchnitt',
        max_avg_placement_player: 'Höchste Durchschnittsplatzierung',
      },
      game_session: {
        all: 'Alle Spiele',
        played_at: 'Gespielt am',
        players: 'Spieler',
        winners: 'Gewinner',
        score: 'Punkte',
      },
    },
    game_session: {
      dialog: {
        add: {
          title: 'Neues Spiel',
          played_at: 'Gespielt am',
          players: 'Spieler',
          evaluation: 'Auswertung',
        },
      },
    },
    layout: {
      dashboard: 'Dashboard',
      player: 'Spieler',
      game: 'Spiele',
      ranking: 'Ranking',
    },
    login: {
      dialog: {
        title: 'Anmelden',
        email: 'E-Mail',
        password: 'Passwort',
      },
    },
    player: {
      dialog: {
        add: {
          title: 'Neuer Spieler',
          name: 'Name',
          name_hint: 'Einzigartiger Name, der für die Identifizierung genutzt wird.',
          display_name: 'Anzeigename',
        },
      },
      achievement: {
        max_played_game: 'Meist gespielt',
        max_wins_game: 'Meist gewonnen',
        max_winrate_game: 'Höchste Gewinnrate',
      },
      game_session: {
        all: 'Alle Spiele',
        played_at: 'Gespielt am',
        game: 'Spiel',
        score: 'Punkte',
        placement: 'Platzierung',
      },
    },
    ranking: {
      year_all: 'Alle',
      max_winrate: 'Höchste Gewinnrate',
      max_avg_placement: 'Höchste Durchschnittsplatzierung',
      max_games_won: 'Meist gewonnen',
      max_games_played: 'Meist gespielt',
    },
    validator: {
      required: 'Plichtfeld.',
      email: 'Ungültige E-Mail.',
      whitespace: 'Keine Leerzeichen erlaubt.',
      unique: 'Muss einzigartig sein.',
    },
  },
}

const datetimeFormats = {
  en: {
    fullDateWithWeekday: {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    },
  },
  de: {
    fullDateWithWeekday: {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    },
  },
} as IntlDateTimeFormats

export default createI18n({
  legacy: false,
  locale: 'de',
  fallbackLocale: 'en',
  messages,
  datetimeFormats,
})
