import React from "react";

function calendars() {
    return (
        <div>
            <h1>On the Calendars</h1>
            <h2>Sample Input</h2>
            <p>NC state fair with Dasia, Syndey pole, and Susan in Raleigh</p>
            <p>Phone call with Moma</p>
            <p>Audiobook</p>
            <p>Music</p>
            <p>Event with person in location</p>
            <p>
                <button className='bg-blue-500 py-1 px-6 rounded-3xl text-white'>Hobby</button> with <button className='bg-pink-500 py-1 px-6 rounded-3xl text-white'>Person</button>
            </p>
            <p>
                <button className='bg-blue-500 py-1 px-6 rounded-3xl text-white'>Hobby</button> with <button className='bg-pink-500 py-1 px-6 rounded-3xl text-white'>Person</button>, <button className='bg-pink-500 py-1 px-6 rounded-3xl text-white'>Person</button>, and <button className='bg-pink-500 py-1 px-6 rounded-3xl text-white'>Person</button> at <button className='bg-violet-600 py-1 px-6 rounded-3xl text-white'>Location</button>
            </p>
            <p>
                <button className='bg-violet-600 py-1 px-6 rounded-3xl text-white'>Location</button> with <button className='bg-pink-500 py-1 px-6 rounded-3xl text-white'>Person</button>
            </p>
            <p>
                <button className='bg-blue-500 py-1 px-6 rounded-3xl text-white'>Hobby</button>
            </p>
        </div>
    );
}

export default calendars;