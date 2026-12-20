import React, { useEffect, useState, useCallback, useReducer} from 'react';
import {
  validateTimeStamp,
  profileReducer,
  MessageContext,
  UserProfile,
  loadUser,
  saveUser,
  sendMessage
} from "./MessagesContext";

export interface MessageContextType {
  profile: UserProfile;
  awaitingResponse: boolean;
  handleRegister: (email: string) => void;
  handleMessageSubmit: (message: string) => Promise<void>;
  loadUser: () => void;
}

// Restores the saved profile, clearing a previous submission once the wait period has passed.
const initProfile = (): UserProfile => {
  const saved = loadUser();
  if (saved.hasSubmitted && validateTimeStamp(saved.submittedAt)) {
    return profileReducer(saved, { type: 'RESET_SUBMIT' });
  }
  return saved;
};

export default function MessagesProvider({ children }: React.PropsWithChildren) {

  const [profile, dispatch] = useReducer(profileReducer, undefined, initProfile);
  const [awaitingResponse, setAwaitingResponse] = useState(false);

  const handleRegister = useCallback((
    email: string,
    ): void => {
    const profileData = {
      ...profile,
      email,
    };
    if (validateTimeStamp(profile?.submittedAt)) {
      profileData.hasSubmitted = false;
    }
    const savedProfile: UserProfile = saveUser(profileData);
    dispatch({ type: 'REGISTER', payload: { email: savedProfile.email }});
  }, [profile]);

  const handleMessageSubmit = useCallback(async (message: string): Promise<void> => {
    if (profile) {
      try {
        setAwaitingResponse(true);
        const response = await sendMessage({ email: profile.email, text: message });
        if (response.status === 200) {
          dispatch({ type: 'SUBMIT', payload: { timestamp: response.timestamp }});
        }
      } catch(e) {
        dispatch({ type: 'RESET_SUBMIT' });
        throw new Error('Message Provider send message error', { cause: e });
      } finally {
        setAwaitingResponse(false);
      }
    } else {
      throw new Error('Unable to send Message, no profile loaded');
    }
  }, [profile, dispatch, setAwaitingResponse]);

  useEffect(() => {
    saveUser(profile);
  }, [profile]);

  return (
    <MessageContext.Provider value={{ profile, awaitingResponse, handleRegister, handleMessageSubmit, loadUser }}>
      {children}
    </MessageContext.Provider>
  )
}