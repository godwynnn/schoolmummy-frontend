import React from 'react'

function UpgradeButtonWrapper({Element,plan}) {
  return (
    <div>
        <p>Upgrade to {plan}</p>
        {Element}
    </div>
  )
}

export default UpgradeButtonWrapper