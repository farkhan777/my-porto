import React from 'react'
import Timeline, { TimelineItem } from './Timeline'
import { education, experience } from '@/data/site'

export const Experience = () => (
  <Timeline heading='Experience'>
    {experience.map(({ position, ...job }) => <TimelineItem key={position + job.time} title={position} {...job} />)}
  </Timeline>
)

export const Education = () => (
  <Timeline heading='Education'><TimelineItem {...education} /></Timeline>
)
