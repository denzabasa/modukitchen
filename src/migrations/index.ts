import * as migration_20261210_152321_initial_schema from './20261210_152321_initial_schema';
import * as migration_20261215_140738_vercel_blob_storage from './20261215_140738_vercel_blob_storage';

export const migrations = [
  {
    up: migration_20261210_152321_initial_schema.up,
    down: migration_20261210_152321_initial_schema.down,
    name: '20261210_152321_initial_schema',
  },
  {
    up: migration_20261215_140738_vercel_blob_storage.up,
    down: migration_20261215_140738_vercel_blob_storage.down,
    name: '20261215_140738_vercel_blob_storage'
  },
];
