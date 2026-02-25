import EventCard from '@/components/EventCard'
import ExploreBtn from '@/components/ExploreBtn'
import events from '@/lib/constants'
import React from 'react'

const Page = () => {
  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev <br /> Events You Can't Miss</h1>
      <p className="text-center m-5">Hackathons, Meetups, and Conferences, All in One</p>
      <ExploreBtn />
      <div>
        <h3>Featured Events</h3>
        <ul className="events">
          {events && events.length > 0 && events.map((event: IEvent) => (
            <li key={event.title} className="list-none">
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Page
