import { Form, ActionPanel, Action, showToast } from "@raycast/api";

type Values = {
  serverName: string;
  serverURL: string;
  apiToken: string;
};

export default function Command() {
  function handleSubmit(values: Values) {
    console.log(values);
    showToast({ title: "Successfully added server" });
  }

  return (
    <Form
      actions={
        <ActionPanel>
          <Action.SubmitForm onSubmit={handleSubmit} />
        </ActionPanel>
      }
    >
      <Form.TextField id="serverName" title="Server name" placeholder="server1" />

      <Form.TextField id="serverURL" title="Server URL" placeholder="https://truenas.example.local" />
      <Form.PasswordField id="apiToken" title="API Token"></Form.PasswordField>
    </Form>
  );
}
