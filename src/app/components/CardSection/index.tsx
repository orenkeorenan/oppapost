import React from 'react'
import CardLayout from './layout'
import Card from './Card'

const cards = [
    {
        title:"Card 1",
        description:"This is the description for card 1."
    },
    {
        title:"Card 2",
        description:"This is the description for card 2."
    },
    {
        title:"Card 3",
        description:"This is the description for card 3."
    },
    {
        title:"Card 4",
        description:"This is the description for card 4." 
    },
    {
        title:"Card 5",
        description:"This is the description for card 5."
    },
    {
        title:"Card 6",
        description:"This is the description for card 6."
    },
    {
        title:"Card 7",
        description:"This is the description for card 7."
    }
]

function CardSection() {
  return (
    <CardLayout>
        {cards.map((card, idx)=>(
            <Card key={idx} title={card.title} description={card.description} />
        ))}
    </CardLayout>
  )
}

export default CardSection