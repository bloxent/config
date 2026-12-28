import './styles.css';
import { definePterodactylExtension } from '@pterodactyl/sdk';
import { useOpen } from './plans';
import { named } from './named';

export default definePterodactylExtension({
    setup({ screens }) {
        // Only where Plans leaves it open. The page of the administrator is never hidden.
        screens.register('main', named(() => import('./Page')), { visible: ({ server }) => useOpen('config', server) });
        screens.register('owner', named(() => import('./Owner')));
    },
});
