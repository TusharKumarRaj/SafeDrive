/**
 * SafeDrive — Root Index Redirect
 *
 * Redirects from the root route to the tabs layout.
 */

import { Redirect } from 'expo-router';

export default function RootIndex() {
  return <Redirect href="/(tabs)" />;
}
