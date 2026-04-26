import { useRef, useEffect } from 'react';

// Custom hook to handle Can't perform a React state update on an unmounted component. 
export const useIsMounted = () => {
    const isMounted = useRef(false);
    useEffect(() => {
      isMounted.current = true;
      return () => {
        isMounted.current = false;
      };
    }, []);
    return isMounted;
  };

// Example of how to use custom hook 
  // const isMounted = useIsMounted();
  // useEffect(() => {
  //   asyncCall().then(data => {
  //     if (isMounted.current) { setData(data); }
  //   })
  // });
