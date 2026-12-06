import React, { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router';

import { BUTTON_LABELS, PAGE_SIZE } from 'components/generics/v2';
import { Flex } from 'components/grids/v5';
import { LinearList } from 'components/lists/v2';
import { Search } from 'components/elements/v2';
import { ContentTitle, EmptyInfo } from 'components/titles/v3';
import { WButton } from 'components/forms/v3';
import { InfiniteScroll } from 'components/scroll/v1';

import { service, ITEMS_HEADER, ROUTE, EMPTY_LIST_MESSAGE } from '../constants';

const GItems = ({ area }) => {
  const navigate = useNavigate();
  const [items, set_items] = useState([]);
  const [loading, set_loading] = useState(false);
  const page = useRef(0);

  const on_create = useCallback(() => {
    navigate(ROUTE.NEW);
  }, [navigate]);

  const on_select = useCallback((item) => {
    navigate(`${ROUTE.LIST}/${item._id}`);
  }, [navigate]);

  const load_page = useCallback((search, page) => {
    if (page === 0) return;

    set_loading(true);
    const params = { area_id: area._id };
    if (search) {
      params.search = search;
    }

    service.find_by({ page, limit: PAGE_SIZE }, params)
    .then(({ data }) => {
      if (page === 1) {
        set_items([...data]);
      } else {
        set_items((prev) => [...prev, ...data]);
      }
      set_loading(false);
    })
    .catch(() => {
      set_loading(false);
    });
  }, []);

  const on_search = useCallback((search) => {
    page.current = 1;
    load_page(search, page.current);
  }, [area]);

  const on_load_more = useCallback(() => {
    if (page.current === (items.length / PAGE_SIZE)) {
      load_page(null, ++page.current);
    }
  }, [items, load_page]);

  return (
    <Flex class_name="text-separator">
      <ContentTitle config={ITEMS_HEADER} />

      {/* Search Bar */}
      <Flex.Buttoms>
        <Search on_search={on_search} />
        <WButton variant="contained" on_click={on_create} label={BUTTON_LABELS.NEW} />
      </Flex.Buttoms>

      {/* Flat List */}
      <Flex.Item>
        {(items.length === 0) && <EmptyInfo description={EMPTY_LIST_MESSAGE} />}
        {(items.length > 0) && <LinearList items={items} loading={loading} on_select={on_select} />}
        <InfiniteScroll loading={loading} on_load_more={on_load_more} />
      </Flex.Item>
    </Flex>
  );
};

export { GItems };