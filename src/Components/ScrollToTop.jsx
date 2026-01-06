import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // إعادة التمرير إلى الأعلى عند تغيير المسار
  }, [pathname]);

  return null;
}

export default ScrollToTop;