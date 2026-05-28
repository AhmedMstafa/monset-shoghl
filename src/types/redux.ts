export type SerializableObject = Record<string, unknown>;

export interface WorkerReduxInitializerProps {
  worker: SerializableObject;
}

export interface CustomerReduxInitializerProps {
  customer: SerializableObject;
}

export interface ReduxProviderProps {
  children: React.ReactNode;
}
