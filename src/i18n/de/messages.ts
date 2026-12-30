export default {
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
}
