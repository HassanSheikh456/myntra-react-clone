import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsActions } from "../store/itemsSlice";
import { setLoader } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const dispatch = useDispatch();
  const fetchStatus = useSelector((store) => store.fetchStatus);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(setLoader(true));
    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(setLoader(false));

        dispatch(itemsActions.addInitialItems(items[0]))
      });

    return () => {
      controller.abort();
    };
  }, []);

  return <></>

};

export default FetchItems;
