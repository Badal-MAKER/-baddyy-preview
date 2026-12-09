// Серия «drop» каталога 2026: фото не дублируются, а передаются живыми перепривязками
// от модулей-источников. В production эти модули — заглушки: после ensurePhotos(id)
// настоящие значения приходят чанком и подставляются на место через живые привязки.
// Модуль намеренно не копирует значения (никаких вычислений на верхнем уровне):
// копия зафиксировала бы заглушку-плейсхолдер и не обновилась бы после загрузки.
export {
  photo_collection_run_fitting as pulseHero,
  photo_next_wave_amateur_runner as pulseStory,
} from '../collection/photos.js';
export { photos as prismPhotos } from '../legacy/prism-beauty/photos.js';
