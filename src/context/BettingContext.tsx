'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { BettingSlip, BetSelection, Match } from '@/types';

interface BettingState {
  bettingSlip: BettingSlip;
  isOpen: boolean;
}

type BettingAction =
  | { type: 'ADD_SELECTION'; payload: BetSelection }
  | { type: 'REMOVE_SELECTION'; payload: string }
  | { type: 'UPDATE_STAKE'; payload: { matchId: string; stake: number } }
  | { type: 'CLEAR_SLIP' }
  | { type: 'TOGGLE_SLIP' }
  | { type: 'CLOSE_SLIP' };

const initialState: BettingState = {
  bettingSlip: {
    selections: [],
    totalStake: 0,
    totalPotentialWin: 0,
  },
  isOpen: false,
};

function bettingReducer(state: BettingState, action: BettingAction): BettingState {
  switch (action.type) {
    case 'ADD_SELECTION': {
      const existingIndex = state.bettingSlip.selections.findIndex(
        (selection) => selection.matchId === action.payload.matchId
      );

      let newSelections;
      if (existingIndex >= 0) {
        // Replace existing selection
        newSelections = [...state.bettingSlip.selections];
        newSelections[existingIndex] = action.payload;
      } else {
        // Add new selection
        newSelections = [...state.bettingSlip.selections, action.payload];
      }

      const totalStake = newSelections.reduce((sum, selection) => sum + selection.stake, 0);
      const totalPotentialWin = newSelections.reduce((sum, selection) => sum + selection.potentialWin, 0);

      return {
        ...state,
        bettingSlip: {
          selections: newSelections,
          totalStake,
          totalPotentialWin,
        },
      };
    }

    case 'REMOVE_SELECTION': {
      const newSelections = state.bettingSlip.selections.filter(
        (selection) => selection.matchId !== action.payload
      );
      const totalStake = newSelections.reduce((sum, selection) => sum + selection.stake, 0);
      const totalPotentialWin = newSelections.reduce((sum, selection) => sum + selection.potentialWin, 0);

      return {
        ...state,
        bettingSlip: {
          selections: newSelections,
          totalStake,
          totalPotentialWin,
        },
      };
    }

    case 'UPDATE_STAKE': {
      const newSelections = state.bettingSlip.selections.map((selection) => {
        if (selection.matchId === action.payload.matchId) {
          const newStake = action.payload.stake;
          const newPotentialWin = newStake * selection.odds;
          return { ...selection, stake: newStake, potentialWin: newPotentialWin };
        }
        return selection;
      });

      const totalStake = newSelections.reduce((sum, selection) => sum + selection.stake, 0);
      const totalPotentialWin = newSelections.reduce((sum, selection) => sum + selection.potentialWin, 0);

      return {
        ...state,
        bettingSlip: {
          selections: newSelections,
          totalStake,
          totalPotentialWin,
        },
      };
    }

    case 'CLEAR_SLIP':
      return {
        ...state,
        bettingSlip: {
          selections: [],
          totalStake: 0,
          totalPotentialWin: 0,
        },
      };

    case 'TOGGLE_SLIP':
      return {
        ...state,
        isOpen: !state.isOpen,
      };

    case 'CLOSE_SLIP':
      return {
        ...state,
        isOpen: false,
      };

    default:
      return state;
  }
}

interface BettingContextType {
  state: BettingState;
  addSelection: (match: Match, selection: 'home' | 'draw' | 'away', stake: number) => void;
  removeSelection: (matchId: string) => void;
  updateStake: (matchId: string, stake: number) => void;
  clearSlip: () => void;
  toggleSlip: () => void;
  closeSlip: () => void;
}

const BettingContext = createContext<BettingContextType | undefined>(undefined);

export function BettingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bettingReducer, initialState);

  const addSelection = (match: Match, selection: 'home' | 'draw' | 'away', stake: number) => {
    const odds = match.odds[selection];
    const potentialWin = stake * odds;
    
    const betSelection: BetSelection = {
      matchId: match.id,
      match,
      selection,
      odds,
      stake,
      potentialWin,
    };

    dispatch({ type: 'ADD_SELECTION', payload: betSelection });
  };

  const removeSelection = (matchId: string) => {
    dispatch({ type: 'REMOVE_SELECTION', payload: matchId });
  };

  const updateStake = (matchId: string, stake: number) => {
    dispatch({ type: 'UPDATE_STAKE', payload: { matchId, stake } });
  };

  const clearSlip = () => {
    dispatch({ type: 'CLEAR_SLIP' });
  };

  const toggleSlip = () => {
    dispatch({ type: 'TOGGLE_SLIP' });
  };

  const closeSlip = () => {
    dispatch({ type: 'CLOSE_SLIP' });
  };

  return (
    <BettingContext.Provider
      value={{
        state,
        addSelection,
        removeSelection,
        updateStake,
        clearSlip,
        toggleSlip,
        closeSlip,
      }}
    >
      {children}
    </BettingContext.Provider>
  );
}

export function useBetting() {
  const context = useContext(BettingContext);
  if (context === undefined) {
    throw new Error('useBetting must be used within a BettingProvider');
  }
  return context;
}
