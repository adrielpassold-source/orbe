import { LocalRepository } from "@/repositories/localRepository";
import { GoogleRepository } from "@/repositories/googleRepository";

const usarGoogle = true;

export const FinanceRepository =
  usarGoogle
    ? GoogleRepository
    : LocalRepository;