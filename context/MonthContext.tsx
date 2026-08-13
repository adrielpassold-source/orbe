"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type MonthContextType = {
  mesSelecionado: Date;

  proximoMes: () => void;

  mesAnterior: () => void;

  definirMes: (mes: Date) => void;

  tituloMes: string;

  chaveMes: string;
};

const MonthContext =
  createContext<MonthContextType | null>(
    null
  );

const STORAGE_KEY =
  "orbe-mes-selecionado";

function inicioDoMes(data: Date) {
  return new Date(
    data.getFullYear(),
    data.getMonth(),
    1,
    12
  );
}

export function MonthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [mesSelecionado, setMesSelecionado] =
    useState(() => {

      if (
        typeof window === "undefined"
      ) {
        return inicioDoMes(new Date());
      }

      const salvo =
        localStorage.getItem(
          STORAGE_KEY
        );

      if (!salvo) {
        return inicioDoMes(new Date());
      }

      const mesSalvo = new Date(salvo);

      return Number.isNaN(mesSalvo.getTime())
        ? inicioDoMes(new Date())
        : inicioDoMes(mesSalvo);

    });

  useEffect(() => {

    localStorage.setItem(
      STORAGE_KEY,
      mesSelecionado.toISOString()
    );

  }, [mesSelecionado]);

  function proximoMes() {

    setMesSelecionado((atual) => {

      return new Date(
        atual.getFullYear(),
        atual.getMonth() + 1,
        1,
        12
      );

    });

  }

  function mesAnterior() {

    setMesSelecionado((atual) => {

      return new Date(
        atual.getFullYear(),
        atual.getMonth() - 1,
        1,
        12
      );

    });

  }

  function definirMes(
    mes: Date
  ) {

    setMesSelecionado(inicioDoMes(mes));

  }

  const value = useMemo(
    () => ({

      mesSelecionado,

      proximoMes,

      mesAnterior,

      definirMes,

      tituloMes:
        mesSelecionado.toLocaleDateString(
          "pt-BR",
          {
            month: "long",
            year: "numeric",
          }
        ),

      chaveMes:

        `${mesSelecionado.getFullYear()}-${String(
          mesSelecionado.getMonth() + 1
        ).padStart(2, "0")}`,

    }),
    [mesSelecionado]
  );

  return (
    <MonthContext.Provider
      value={value}
    >
      {children}
    </MonthContext.Provider>
  );
}

export function useMonth() {

  const context =
    useContext(MonthContext);

  if (!context) {

    throw new Error(
      "useMonth deve ser usado dentro de MonthProvider."
    );

  }

  return context;
}
