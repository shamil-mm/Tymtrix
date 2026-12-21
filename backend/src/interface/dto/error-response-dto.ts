/** The shape of every error response: { "error": { "code": "...", "message": "..." } } */
export interface ErrorResponseDto {
  readonly error: {
    readonly code: string;
    readonly message: string;
  };
}
