import { Lesson, TrackId } from '../../types';
import { javaLessons } from './javaLessons';
import { pythonLessons } from './pythonLessons';
import { jsLessons } from './jsLessons';
import { cLessons } from './cLessons';
import { cppLessons } from './cppLessons';
import { csharpLessons } from './csharpLessons';
import { htmlLessons, cssLessons } from './htmlCssLessons';
import { sqlLessons } from './sqlLessons';
import { reactLessons } from './reactLessons';
import { nodeLessons } from './nodeLessons';
import { LESSON_VIDEOS } from '../videos';

const rawLessons: Lesson[] = [
  ...javaLessons,
  ...pythonLessons,
  ...jsLessons,
  ...cLessons,
  ...cppLessons,
  ...csharpLessons,
  ...htmlLessons,
  ...cssLessons,
  ...sqlLessons,
  ...reactLessons,
  ...nodeLessons,
];

export const allLessons: Lesson[] = rawLessons.map((lesson) => ({
  ...lesson,
  video: lesson.video ?? LESSON_VIDEOS[lesson.id],
}));

export function getLessonsByTrack(trackId: TrackId): Lesson[] {
  return allLessons.filter((l) => l.trackId === trackId);
}

export function getLessonById(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}
