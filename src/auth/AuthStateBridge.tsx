
import { useEffect } from "react";

import { useAuth } from "./AuthContext";

import { useAppDispatch } from "../store/hooks";

import {
  resetEmployees
} from "../store/employeeSlice";

export default function AuthStateBridge() {

  const {
    initialized,
    authenticated
  } = useAuth();

  const dispatch = useAppDispatch();

  useEffect(() => {

    if (initialized && !authenticated) {

      dispatch(resetEmployees());
    }

  }, [
    initialized,
    authenticated,
    dispatch
  ]);

  return null;
}
