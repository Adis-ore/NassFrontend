// Icon for a sport, chosen in the admin (see SPORT_ICONS in lib/sports.js)
import { MdSportsSoccer, MdSportsBasketball, MdSportsVolleyball, MdSportsHandball, MdSportsTennis } from 'react-icons/md'
import { GiPingPongBat, GiShuttlecock, GiRunningShoe, GiChessKnight, GiBoxingGlove, GiTrophyCup } from 'react-icons/gi'

const ICONS = {
  soccer: MdSportsSoccer,
  basketball: MdSportsBasketball,
  athletics: GiRunningShoe,
  badminton: GiShuttlecock,
  volleyball: MdSportsVolleyball,
  'table-tennis': GiPingPongBat,
  tennis: MdSportsTennis,
  handball: MdSportsHandball,
  chess: GiChessKnight,
  boxing: GiBoxingGlove,
  other: GiTrophyCup,
}

export default function SportIcon({ icon, size = 20, className = '' }) {
  const Icon = ICONS[icon] || ICONS.other
  return <Icon size={size} className={className} aria-hidden="true" />
}
