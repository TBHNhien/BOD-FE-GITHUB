const QUERY_KEYS = {
  AUTH: {
    LOGIN: ['auth', 'login'],
    LOGOUT: ['auth', 'logout'],
    USER: ['auth', 'user'],
    GG_MAP_API_KEY: ['auth', 'google-map-api-key'],
  },
  STUDY: {
    LIST: ['study', 'list'],
    DETAIL: (windfarm_id: number) => ['study', 'detail', windfarm_id],
    DETAIL_BY_NAME: (windfarm_name: string) => [
      'study',
      'detail_by_name',
      windfarm_name,
    ],
    CREATE: ['study', 'create'],
    UPDATE: (windfarm_id: number) => ['study', 'update', windfarm_id],
    DELETE: (windfarm_id: number) => ['study', 'delete', windfarm_id],
    CONTACTS: (windfarm_id: number) => ['study', 'contacts', windfarm_id],
    STUDY_TYPES: ['study', 'study-types'],
    COMPANY: (companyId?: number) => ['study', 'company', companyId],
  },

  FOLLOW_UP: {
    LIST: (windfarm_id: number) => ['follow-up', 'list', windfarm_id],
    DETAIL: (follow_up_id: string) => ['follow-up', 'detail', follow_up_id],
    CREATE: ['follow-up', 'create'],
    UPDATE: (follow_up_id: string) => ['follow-up', 'update', follow_up_id],
    DELETE: (follow_up_id: string) => ['follow-up', 'delete', follow_up_id],
  },

  MONITORING: {
    LIST_TYPE: ['monitoring', 'list_type'],
  },
  OUTING: {
    LIST: (windfarm_id: number) => ['outing', 'list', windfarm_id],
    DETAIL: (outing_id: number) => ['outings', 'detail', outing_id],
    DETAIL_SLIDE: (outing_id: number) => ['outings', 'detail_slide', outing_id],
    CREATE: ['outings', 'create'],
    UPDATE: (outing_id: number) => ['outings', 'update', outing_id],
    STATUS_LIST: ['status'],
  },
  METEO_CONDITION: {
    LIST: ['meteo-condition', 'list'],
  },
  CALENDAR: {
    LIST: (windfarm_id: number) => ['calendar', 'list', windfarm_id],
  },
  DOCUMENT: {
    LIST: (windfarm_id: number) => ['document', 'list', windfarm_id],
    DOCUMENT_TYPES: ['document', 'list_document_types'],
  },
  SURFACE: {
    LIST: (outing_id: number) => ['surface', 'list', outing_id],
    LIST_OUTING_SURFACE: (windfarm_id: number) => [
      'surface',
      'list_outing_surface',
      windfarm_id,
    ],
  },
  CARCASSE: {
    LIST: (outing_id: number) => ['carcasse', 'list', outing_id],
    DETAIL: (id: number) => ['carcasse', 'detail', id],
    LIST_CADAVER_TYPE: ['carcasse', 'list_cadaver_type'],
    LIST_BY_WINDFARM_ID: (windfarm_id: number) => [
      'carcasse',
      'list_by_windfarm_id',
      windfarm_id,
    ],
    LIST_TOTAL_NUMBER: (windfarm_id: number) => [
      'carcasse',
      'total_number',
      windfarm_id,
    ],
    SPECIES: (country_code: string) => ['carcasse', 'species', country_code],
    SPECIES_DETAIL: (species_id: number, country_code: string) => [
      'carcasse',
      'species',
      country_code,
      species_id,
    ],
    CARCASS_NUMBER: (windfarm_id: number) => [
      'carcasse',
      'carcass_number',
      windfarm_id,
    ],
    DETAIL_SLIDE: (cadaver_id: number) => [
      'outings',
      'cadaver_slide',
      cadaver_id,
    ],
  },
  WINDTURBINE: {
    LIST: (windfarm_id: number) => ['windturbine', 'list', windfarm_id],
    CHART: (windfarm_id: number) => ['windturbine', 'chart', windfarm_id],
    CARCASSES: (windfarm_id: number) => [
      'windturbine',
      'carcasses',
      windfarm_id,
    ],
  },
  TESTS: {
    OBSERVATION_TESTS: (windfarm_id: number) => [
      'tests',
      'observation-tests',
      windfarm_id,
    ],
    OBSERVATION_TESTS_DETAIL: (id: number) => [
      'tests',
      'observation-tests-detail',
      id,
    ],
    PREDATION_TESTS: (windfarm_id: number) => [
      'tests',
      'predation-tests',
      windfarm_id,
    ],
    PREDATION_TESTS_DETAIL: (id: number) => [
      'tests',
      'predation-tests-detail',
      id,
    ],
    PREDATION_TESTS_LIST_DETAIL: (id: number) => [
      'tests',
      'predation-tests-list-detail',
      id,
    ],
    PREDATION_TESTS_LIST_STATISTICS: (id: number) => [
      'tests',
      'predation-tests-list-statistics',
      id,
    ],
    PREDATION_TESTS_LIST_MAP: (id: number) => [
      'tests',
      'predation-tests-list-map',
      id,
    ],
    DECOYOPTIONS: ['tests', 'decoyoptions'],
    DECOYS: ['tests', 'decoys'],
  },
  CONTACT: {
    UPDATE_USER_ROLE: (user_id: number, status: boolean) => [
      'contact',
      'update-user-role',
      [user_id, status],
    ],
  },
  ANALYSIS: {
    CARCASSES_PER_WINDTURBINE: (study_id: number) => [
      'analysis',
      'carcasses-per-windturbine',
      study_id,
    ],
    CARCASSES_PER_DISTANCE: (study_id: number) => [
      'analysis',
      'carcasses-per-distance',
      study_id,
    ],
    CARCASSES_PER_DATE: (study_id: number) => [
      'analysis',
      'carcasses-per-date',
      study_id,
    ],
    CARCASSES_PER_ORIENTATION: (study_id: number) => [
      'analysis',
      'carcasses-per-orientation',
      study_id,
    ],
    CARCASSES_PER_NATIONAL_STATUS: (study_id: number) => [
      'analysis',
      'carcasses-per-national-status',
      study_id,
    ],
    BATS_AT_ALTITUDE: (study_id: number) => [
      'analysis',
      'bats-at-altitude',
      study_id,
    ],
  },
}
export default QUERY_KEYS
