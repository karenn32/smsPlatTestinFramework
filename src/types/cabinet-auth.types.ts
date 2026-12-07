export interface AuthorizeResponse {
  status: boolean;
  data: {
    authorization_code: string;
    expires_at: number;
  };
}

export interface AccessTokenResponse {
  status: boolean;
  data: {
    access_token: string;
    expires_at: number;
  };
}
