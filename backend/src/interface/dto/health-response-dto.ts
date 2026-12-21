/** Returned by GET /api/v1/health. Used by monitoring to check the API is running. */
export interface HealthResponseDto {
  readonly status: "ok";
}
