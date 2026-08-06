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
        return new Date();
      }

      const salvo =
        localStorage.getItem(
          STORAGE_KEY
        );

      if (!salvo) {
        return new Date();
      }

      return new Date(salvo);

    });

  useEffect(() => {

    localStorage.setItem(
      STORAGE_KEY,
      mesSelecionado.toISOString()
    );

  }, [mesSelecionado]);

  function proximoMes() {

    setMesSelecionado((atual) => {

      const novo = new Date(atual);

      novo.setMonth(
        novo.getMonth() + 1
      );

      return novo;

    });

  }

  function mesAnterior() {

    setMesSelecionado((atual) => {

      const novo = new Date(atual);

      novo.setMonth(
        novo.getMonth() - 1
      );

      return novo;

    });

  }

  function definirMes(
    mes: Date
  ) {

    setMesSelecionado(
      new Date(mes)
    );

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