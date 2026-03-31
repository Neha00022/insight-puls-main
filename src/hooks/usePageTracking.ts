import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { saveTrackingEvent } from "@/lib/tracking";

export function usePageTracking(productId?: string) {
  const location = useLocation();
  const startTime = useRef(Date.now());
  const currentPath = useRef(location.pathname);
  const currentProductId = useRef(productId);

  useEffect(() => {
    currentProductId.current = productId;
  }, [productId]);

  useEffect(() => {
    startTime.current = Date.now();
    currentPath.current = location.pathname;

    return () => {
      const duration = Date.now() - startTime.current;
      // Fire and forget — async but we don't await in cleanup
      saveTrackingEvent({
        page: currentPath.current,
        productId: currentProductId.current,
        duration,
      });
    };
  }, [location.pathname]);
}
