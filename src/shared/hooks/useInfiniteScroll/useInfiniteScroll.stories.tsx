import React, { useState, useRef } from 'react';

import { Meta, StoryFn } from '@storybook/react';

import { useInfiniteScroll } from './index';


export default {

  title: 'Hooks/useInfiniteScroll',

  component: useInfiniteScroll,

} as Meta;


interface Item {

  id: number;

  name: string;

}


const generateItems = (count: number, startId: number = 1): Item[] =>

  Array.from({ length: count }, (_, i) => ({

    id: startId + i,

    name: `Item ${startId + i}`,

  }));


const Template: StoryFn = () => {

  const [items, setItems] = useState<Item[]>(generateItems(20));

  const [isLoading, setIsLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);


  const loadRef = useRef<HTMLDivElement>(null);


  const loadMore = () => {

    if (isLoading) return;


    setIsLoading(true);

    setTimeout(() => {

      const newItems = generateItems(10, items.length + 1);

      setItems(prev => [...prev, ...newItems]);

      setIsLoading(false);


      // Для демонстрации ограничим до 50 элементов

      if (items.length + newItems.length >= 50) {

        setHasMore(false);

      }

    }, 1000);

  };


  useInfiniteScroll({

    target: loadRef,

    onLoadMore: loadMore,

    hasMore,

    isLoading,

    rootMargin: '100px',

    threshold: 0.1,

    enabled: true,

  });


  return (

<div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #ccc', padding: 16 }}>

<ul>

        {items.map(item => (

<li key={item.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>

            {item.name}

</li>

        ))}

</ul>

<div ref={loadRef} style={{ height: '20px' }} />

      {isLoading &&<p>Загрузка...</p>}

      {!hasMore &&<p>Больше нет элементов</p>}

</div>

  );

};


export const Default = Template.bind({});
