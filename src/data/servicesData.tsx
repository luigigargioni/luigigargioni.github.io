import React from 'react'
import { BiWorld } from 'react-icons/bi'
import { FaPeopleCarry, FaRobot } from 'react-icons/fa'

export type ServiceType = {
  id: number
  title: string
  icon: React.ReactNode
}

export const servicesDataEN: ServiceType[] = [
  { id: 1, title: 'Web Applications', icon: <BiWorld /> },
  { id: 2, title: 'AI Integration', icon: <FaRobot /> },
  { id: 3, title: 'Consulting', icon: <FaPeopleCarry /> },
]

export const servicesDataIT: ServiceType[] = [
  { id: 1, title: 'Applicazioni Web', icon: <BiWorld /> },
  { id: 2, title: 'Integrazione AI', icon: <FaRobot /> },
  { id: 3, title: 'Consulenza', icon: <FaPeopleCarry /> },
]
