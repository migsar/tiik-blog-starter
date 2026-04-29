import { atom, computed, map } from 'nanostores';
import type { CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'posts'>;

export interface PostFilterState {
  tags: string[];
}

// Maybe we can add date or author later
export type PostFilterType = 'tag';

export interface PostFilterChange {
  type: PostFilterType;
  value: string;
  state: boolean;
}

const INITIAL_STATE: PostFilterState = {
  tags: [],
};

export const postFilters = map<PostFilterState>(INITIAL_STATE);

const typeToStateMap: Record<PostFilterType, keyof PostFilterState> = {
  tag: 'tags',
};

function getUpdatedState(typeState: string[], value: string): string[] {
  return typeState.includes(value)
    ? typeState.filter((it) => it !== value)
    : [...typeState, value];
}

export const togglePostFilter = ({ type, value }: PostFilterChange) => {
  const stateKey = typeToStateMap[type];
  const currentState = postFilters.get()[stateKey];
  const newState = getUpdatedState(currentState, value);
  
  if (currentState !== newState) {
    postFilters.setKey(stateKey, newState);
  }
};

export const resetPostFilters = () => {
  postFilters.set(INITIAL_STATE);
};
