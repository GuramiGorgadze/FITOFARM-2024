import { useEffect, useState } from 'react';
import { getProductRatingSummaries } from '../api/api';

// { [productHandle]: { average, count } } for every product; empty while
// loading or when the ratings service is unreachable.
function useProductRatingSummaries() {
  const [summaries, setSummaries] = useState({});

  useEffect(() => {
    let active = true;
    getProductRatingSummaries()
      .then(({ data }) => {
        if (active) {
          setSummaries(data || {});
        }
      })
      .catch(() => {
        // no summaries: cards simply show no rating
      });
    return () => {
      active = false;
    };
  }, []);

  return summaries;
}

export default useProductRatingSummaries;
