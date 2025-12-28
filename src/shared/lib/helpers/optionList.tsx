import { nanoid } from 'nanoid';

interface IOptionList<T> {
  array: T[];
  component: React.ComponentType<any>;
  mapProps: (item: T) => Record<string, any>;
}

export const OptionList = <T,>({ array, component: Component, mapProps }: IOptionList<T>) => {
  return (
    <>
      {array.map(item => (
        <Component key={nanoid(3)} {...mapProps(item)} />
      ))}
    </>
  );
};