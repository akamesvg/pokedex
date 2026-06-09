import './StatBar.css'

import { MAX_STAT_VALUE } from '../constants/pokemon'

function StatBar({ name, value }) {
  const percent = (value / MAX_STAT_VALUE) * 100

  return (
    <div className='stat'>
      <span className='stat-name'>{name}</span>
      <span className='stat-value'>{value}</span>
      <div className='stat-bar-bg'>
        <div className='stat-bar-fill' style={{ width: `${percent}%`}}></div>
      </div>
    </div>
    )
}

export default StatBar