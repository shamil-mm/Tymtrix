import type { Request, Response } from "express";
import type { HealthResponseDto } from "../dto/health-response-dto.js";
import type { SuccessResponseDto } from "../dto/success-response-dto.js";
import { HTTP_STATUS } from "../http-status.js";

export function getHealth(_request: Request, response: Response): void {
  const body: SuccessResponseDto<HealthResponseDto> = {
    data: { status: "ok" },
  };
  response.status(HTTP_STATUS.OK).json(body);
}
