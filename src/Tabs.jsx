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
  const [draggedCard, setDraggedCard] = useState(null)
  const [draggedTab, setDraggedTab] = useState(null)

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

  function handleCardClick(tabKey, cardKey) {
    console.log(`Card clicked - Tab: ${tabKey}, Card: ${cardKey}`)
    // You can add custom click behavior here
  }

  function handleDragStart(e, tabKey, card) {
    console.log('Drag started:', { tabKey, card })
    setDraggedCard({ tabKey, card })
    e.dataTransfer.effectAllowed = 'move'
  }

  function handleDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  function handleTabDragStart(e, tabKey, index) {
    setDraggedTab({ tabKey, index })
    e.dataTransfer.effectAllowed = 'move'
    try { e.dataTransfer.setData('text/plain', '') } catch (err) {}
  }

  function handleTabDrop(e, targetIndex) {
    e.preventDefault()
    e.stopPropagation()

    if (!draggedTab) {
      setDraggedTab(null)
      return
    }

    const sourceIndex = draggedTab.index
    if (sourceIndex === targetIndex) {
      setDraggedTab(null)
      return
    }

    const newTabs = [...tabsArray]
    const [moved] = newTabs.splice(sourceIndex, 1)
    newTabs.splice(targetIndex, 0, moved)
    setTabsArray(newTabs)
    setDraggedTab(null)
  }

  function handleDrop(e, targetTabKey) {
    e.preventDefault()
    e.stopPropagation()
    
    console.log('Drop event triggered on tab:', targetTabKey)
    console.log('Dragged card state:', draggedCard)
    
    if (!draggedCard) {
      console.log('No dragged card found')
      return
    }

    const { tabKey: sourceTabKey, card } = draggedCard

    console.log('Moving card from tab', sourceTabKey, 'to tab', targetTabKey)

    // Don't do anything if dropping in the same tab
    if (sourceTabKey === targetTabKey) {
      console.log('Dropped on same tab, no action needed')
      setDraggedCard(null)
      return
    }

    // Create a copy of the tabs array
    const updatedTabs = tabsArray.map(tab => {
      if (tab.key === sourceTabKey) {
        // Remove card from source tab
        console.log('Removing card from source tab:', tab.key)
        return {
          ...tab,
          tabContentArray: tab.tabContentArray.filter(c => c.cardKey !== card.cardKey)
        }
      } else if (tab.key === targetTabKey) {
        // Add card to target tab
        console.log('Adding card to target tab:', tab.key)
        return {
          ...tab,
          tabContentArray: [...tab.tabContentArray, card]
        }
      }
      return tab
    })

    console.log('Updated tabs:', updatedTabs)
    setTabsArray(updatedTabs)
    setDraggedCard(null)
  }

  return (
    <div className='container'>
      
      <div className='bloc-tabs'>
        {tabsArray.map((tab, index) => (
          <div 
            key={tab.key} 
            className={toggleState === tab.key ? 'tabs active-tab':'tabs'} 
            onClick={() => toggleHandler(tab.key)}
            onDragOver={handleDragOver}
            onDrop={(e) => { if (draggedCard) handleDrop(e, tab.key); else if (draggedTab) handleTabDrop(e, index); }}
            draggable="true"
            onDragStart={(e) => handleTabDragStart(e, tab.key, index)}
          >
            <span className="tab-title">{tab.tabTitle}</span>
            <span className="close-btn" onClick={(e) => removeTabHandler(e, tab.key)}>×</span>
          </div>
        ))}
        <div className={'tabs'} onClick={() => addTabHandler()}> + </div>
      </div>
      
      <div className='content-tabs'>
        {tabsArray.map(content => (
          <div 
            key={content.key} 
            className={toggleState === content.key ? 'content active-content':'content invisible-content'}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, content.key)}
          >
            <h2>{content.tabTitle}</h2>
            <hr />

            {content.tabContentArray.map(contenido => (
              <div 
                key={contenido.cardKey}
                className="draggable-card"
                draggable="true"
                onDragStart={(e) => handleDragStart(e, content.key, contenido)}
                onClick={() => handleCardClick(content.key, contenido.cardKey)}
              >
                <p>Card {contenido.cardKey}</p>
                <p>{contenido.data}</p>
              </div>
            ))}
          </div>
        ))}

      </div>
    </div>
  )
}

export default Tabs;