import React, { useState } from 'react'
import Job from './Job';


function FeaturedJobs() {
  const [jobs, setJobs] = useState([
    {
      "id": "16989a49636736ec8c092c7e407da591",
      "title": "Field Technician IV - On-Wing Services",
      "city": "New Jersey",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066805
    },
    {
      "id": "ac1d179f4bfac163fb11c64ce42e3769",
      "title": "Service Engineer",
      "city": "Singapore",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066803
    },
    {
      "id": "dd0b489d4cccffd4275e36e47821dd9",
      "title": "Product Support Engineer",
      "city": "London North Pole",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066802
    },
    {
      "id": "260f3d6d862fc1d4ffc10066af24eb7c",
      "title": "Product Support Engineer - Rail",
      "city": "Stoke Gifford",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066801
    },
    {
      "id": "1b3f4c7e997cc7d1583b8179316ff924",
      "title": "Site Team Leader - Rail",
      "city": "London North Pole",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066799
    },
    {
      "id": "adf8740cdb4f9995eb31486966bbedd0",
      "title": "Technical Specialist",
      "city": "Dordrecht",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066798
    },
    {
      "id": "8dc4852bd698fe865518ade45a8fe298",
      "title": "Senior Naval Service Engineer - Gas Turbine Controls / CanMan",
      "city": "Working from home US",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066797
    },
    {
      "id": "28461ed473ae77d64ba5ff7fe1ee5a9a",
      "title": "EJ200 Engine Test Operator",
      "city": "Dhahran",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066795
    },
    {
      "id": "3eb63c92937d5583eb41912cbb06a8f5",
      "title": "Service Engineer",
      "city": "Tukang",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066794
    },
    {
      "id": "9961f79c414c543518cd521d23222833",
      "title": "Customer Support Service Technician (MTU Engines)",
      "city": "Tukang",
      "state": "",
      "category": "Field Services JFG",
      "startDate": 1727356066792
    }
  ]);

  return (
    <div className='w-[80vw] bg-amber-500  flex gap-4 my-10  mx-auto overflow-scroll'>
      {jobs && jobs.map((job, index) => {
        return <Job {...job} key={index} />
      }



      )}
    </div>
  )
}

export default FeaturedJobs