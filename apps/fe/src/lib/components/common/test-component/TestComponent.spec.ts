import { render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import TestComponent from './TestComponent.svelte';

it('This is just a test', async () => {
	const { getByTestId, queryByTestId } = render(TestComponent, {
		props: {
			testProp: 'This is a test',
			show: false,
		},
	});

	// STATIC ELEMENT
	const testElem = getByTestId('test-id');
	expect(testElem).toHaveTextContent('This is a test');

	// BUTTON INTERACTION
	const showButton = getByTestId('show-button');
	expect(showButton).toBeVisible();

	// DYNAMIC ELEMENT
	expect(queryByTestId('show-test')).toBe(null);
	await userEvent.click(showButton);

	const showElem = getByTestId('show-test');
	expect(showElem).toBeVisible();
});
