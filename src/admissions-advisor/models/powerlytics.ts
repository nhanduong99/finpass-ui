export interface PowerlyticsGeographyData {
  zipcode: string;
  zip_plus_4: string;
  cluster: string;
  no_z4: number;
  county_name: string;
  msa_name: string;
  state_name: string;
  state_abbr: string;
  division: string;
  region: string;
  num_z4s_in_cluster: number;
  number_of_returns_in_cluster: number;
  cluster_total_business_income: string;
  avg_business_income: string;
  adult_avg_business_income: string;
  cluster_total_disposable_income: string;
  avg_disposable_income: string;
  adult_avg_disposable_income: string;
  cluster_total_retirement_income: string;
  avg_retirement_income: string;
  adult_avg_retirement_income: string;
  cluster_total_wealth_income: string;
  avg_wealth_income: string;
  adult_avg_wealth_income: string;
  hh_iv_score: number;
  hh_high_low_indicator: string;
  adult_hh_iv_score: number;
  adult_hh_high_low_indicator: string;
  w2_iv_score: number;
  w2_high_low_indicator: string;
  median_household_income: string;
  adult_median_household_income: string;
  median_w2_income: string;
  capacity_to_pay: number;
}

export interface ResponseRecord {
  taxyear: number;
  geography: PowerlyticsGeographyData[];
}

export interface Response {
  data_type: string;
  data_level: string;
  response_records: ResponseRecord[];
}

export interface PowerlyticsResponse {
  response: Response;
}
