import { computed, map } from 'nanostores';

export const DEFAULT_PAGE_LENGTH = 6;

export interface PostFilterState {
  tags: string[];
  currentPage: number;
  pageLength: number;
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
  currentPage: 1,
  pageLength: DEFAULT_PAGE_LENGTH,
};

export const postFilters = map<PostFilterState>(INITIAL_STATE);

export const currentPage = computed(postFilters, (state) => state.currentPage);
export const pageLength = computed(postFilters, (state) => state.pageLength);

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
    postFilters.setKey('currentPage', 1);
  }
};

export const resetPostFilters = () => {
  postFilters.set(INITIAL_STATE);
};

export const setPage = (page: number) => {
  postFilters.setKey('currentPage', page);
};

export const totalPages = (totalPosts: number) => {
  const { pageLength } = postFilters.get();
  return Math.ceil(totalPosts / pageLength);
};
