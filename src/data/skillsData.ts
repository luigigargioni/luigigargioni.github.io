import chroma from 'assets/skills/chroma.svg'
import docker from 'assets/skills/docker.svg'
import fastapi from 'assets/skills/fastapi.svg'
import gazebo from 'assets/skills/gazebo.svg'
import huggingface from 'assets/skills/huggingface.svg'
import langgraph from 'assets/skills/langgraph.webp'
import nodejs from 'assets/skills/nodejs.svg'
import postgresql from 'assets/skills/postgresql.svg'
import python from 'assets/skills/python.svg'
import react from 'assets/skills/react.svg'
import robotArm from 'assets/skills/robot-arm.svg'
import ros from 'assets/skills/ros.webp'
import typescript from 'assets/skills/typescript.svg'

/** A tool has its logo; a research area is only named. */
export type Skill = { name: string; icon?: string }

/** Tools for research (robotics, AI, LLMs). */
export const skillsAIRobotics: Skill[] = [
  { name: 'ROS 2', icon: ros },
  { name: 'Gazebo', icon: gazebo },
  { name: 'Denso Cobotta', icon: robotArm },
  { name: 'Python', icon: python },
  { name: 'HuggingFace', icon: huggingface },
  { name: 'LangGraph', icon: langgraph },
  { name: 'ChromaDB', icon: chroma },
]

/** Tools for building software products. */
export const skillsWebSoftware: Skill[] = [
  { name: 'TypeScript', icon: typescript },
  { name: 'React', icon: react },
  { name: 'Node.js', icon: nodejs },
  { name: 'FastAPI', icon: fastapi },
  { name: 'PostgreSQL', icon: postgresql },
  { name: 'Docker', icon: docker },
]
