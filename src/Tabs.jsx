import { useState } from 'react'
import './tabs.css'

const initialTabsArray = [
  {key: 0, tabTitle: 'Dashboard', tabContentArray: [{cardKey: 0, data:'Dashboar content.'}]},
  {key: 1, tabTitle: 'Tab 1', tabContentArray: [{cardKey: 0, data:'Lorem ipsum dolor.'}, {cardKey: 1, data: 'Lorem ipsum sit.'}, {cardKey: 2, data: 'Lorem ipsum sit.'}]},
  {key: 2, tabTitle: 'Tab 2', tabContentArray: [{cardKey: 0, data:'Lorem ipsum dolor.'}, {cardKey: 1, data: 'Lorem ipsum sit.'}, {cardKey: 2, data: 'Lorem ipsum.'}, {cardKey: 3, data: 'Lorem sit.'}]},
  {key: 3, tabTitle: 'Tab 3', tabContentArray: [{cardKey: 0, data:'Lorem ipsum dolor.'}, {cardKey: 1, data: 'Lorem ipsum sit.'}]},
]

function Tabs() {
  const [tabsArray, setTabsArray] = useState(initialTabsArray)
  const [toggleState, setToggleState] = useState(0)
  const [nextKey, setNextKey] = useState(4)

  function toggleHandler(index) {
    setToggleState(index)
    //console.log(index)
  }

  function addTabHandler() {
    const newTab = {key: nextKey, tabTitle: `Tab ${nextKey}`, tabContentArray: [{cardKey: 0, data: `Content nuevo ${nextKey}`}]}
    setTabsArray([...tabsArray, newTab])
    setToggleState(nextKey)
    setNextKey(nextKey + 1)
  }

  function removeTabHandler(e, keyToRemove) {
    e.stopPropagation() // Prevent triggering toggleHandler
    const updatedTabs = tabsArray.filter(tab => tab.key !== keyToRemove)
    setTabsArray(updatedTabs)
    
    // If we're removing the active tab, switch to the first available tab
    if (toggleState === keyToRemove && updatedTabs.length > 0) {
      setToggleState(updatedTabs[0].key)
    }
  }

  return (
    <div className='container'>
      
      <div className='bloc-tabs'>
        {tabsArray.map(tab => (
          <div key={tab.key} className={toggleState === tab.key ? 'tabs active-tab':'tabs'} onClick={() => toggleHandler(tab.key)}>
            <span className="tab-title">{tab.tabTitle}</span>
            <span className="close-btn" onClick={(e) => removeTabHandler(e, tab.key)}>×</span>
          </div>
        ))}
        <div className={'tabs'} onClick={() => addTabHandler()}> + </div>
      </div>
      
      <div className='content-tabs'>
        {tabsArray.map(content => (
          <div key={content.key} className={toggleState === content.key ? 'content active-content':'content invisible-content'}>
            <h2>{content.tabTitle}</h2>
            <hr />

            {content.tabContentArray.map(contenido => (
              <>
                <p>Card {contenido.cardKey}</p>
                <p key={contenido.cardKey}> {contenido.data} </p>
              </>
            ))}
          </div>
        ))}

      </div>
    </div>
  )
}

export default Tabs;