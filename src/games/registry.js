import digit from './digit/index.js'
import grid from './grid/index.jsx'
import switching from './switch/index.jsx'
import motion from './motion/index.jsx'
import geosudo from './geosudo/index.jsx'
import inductive from './inductive/index.jsx'

const games = [digit, grid, switching, motion, geosudo, inductive]

export function findGame(slug) {
  return games.find((game) => game.slug === slug)
}
