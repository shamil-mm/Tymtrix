/** The shape of every successful response: { "data": ... } */
export interface SuccessResponseDto<Data> {
  readonly data: Data;
}
