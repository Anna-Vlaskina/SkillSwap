interface IOptionList<T, P> {
  array: T[];
  component: React.ComponentType<P>;
  mapProps: (item: T) => P;
  getKey: (item: T) => React.Key;
}

export const OptionList = <T, P>({
  array,
  component: Component,
  mapProps,
  getKey,
}: IOptionList<T, P>) => {
  return (
    <>
      {array.map(item => (
        <Component key={getKey(item)} {...mapProps(item)} />
      ))}
    </>
  );
};
