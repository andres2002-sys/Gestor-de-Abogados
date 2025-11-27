'use client'

import React from 'react'
import { CaseState } from '../types/case'

interface Props {
  currentState: CaseState
  onStateChange?: (state: CaseState) => void
}

const STATES: CaseState[] = ['Nuevo', 'En progreso', 'Pendiente', 'Completado', 'Archivado']

export default function ProcessStateBus({ currentState, onStateChange }: Props) {
  const currentIndex = STATES.indexOf(currentState)

  return (
    <div className="w-full overflow-x-auto py-4">
      <div className="flex items-center min-w-max">
        {STATES.map((state, index) => {
          const isActive = index <= currentIndex
          const isCurrent = index === currentIndex

          return (
            <div key={state} className="flex items-center">
              <div className="relative flex flex-col items-center group">
                <button
                  onClick={() => onStateChange && onStateChange(state)}
                  disabled={!onStateChange}
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all z-10 
                    ${isActive
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-slate-300 text-slate-400 hover:border-blue-400'
                    }
                    ${isCurrent ? 'ring-4 ring-blue-100 scale-110' : ''}
                  `}
                >
                  {index + 1}
                </button>
                <span className={`absolute top-12 text-xs font-medium whitespace-nowrap ${isActive ? 'text-blue-700' : 'text-slate-400'}`}>
                  {state}
                </span>
              </div>
              {index < STATES.length - 1 && (
                <div className={`w-16 h-1 mx-2 ${index < currentIndex ? 'bg-blue-600' : 'bg-slate-200'}`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
