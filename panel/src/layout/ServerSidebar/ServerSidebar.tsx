import { cn } from '@/lib/utils';
import { handleExternalLinkClick } from "@/lib/navigation";
import ServerMenu from './ServerMenu';
import ServerControls from './ServerControls';
import ServerStatus from './ServerStatus';
import ServerSchedule from './ServerSchedule';
import DynamicAdvert from '@/components/DynamicAdvert';


type ServerSidebarProps = {
    isSheet?: boolean;
};
export function ServerSidebar({ isSheet }: ServerSidebarProps) {
    return (
        <aside
            className={cn(
                'flex flex-col gap-4 z-10',
                isSheet ? 'w-full min-w-0 px-4 py-6' : 'tx-sidebar hidden lg:flex',
            )}
        >
            <div className={cn(
                !isSheet && 'rounded-xl border bg-card text-card-foreground shadow-sm p-4',
            )}>
                <ServerMenu />
            </div>
            <hr className={isSheet ? 'block' : 'hidden'} />
            <div className={cn(
                !isSheet && 'rounded-xl border bg-card text-card-foreground shadow-sm p-4',
                'flex flex-col gap-4'
            )}>
                {/* <h2 className="text-lg font-semibold tracking-tight overflow-hidden text-ellipsis">
                    Controls & Status
                </h2> */}
                <ServerControls />
                <ServerStatus />
                <ServerSchedule />
            </div>
            <hr className={isSheet ? 'block' : 'hidden'} />

            <DynamicAdvert placement='sidebar' />

            {window.txConsts.isWebInterface ? (
                <footer className='flex w-full min-w-0 flex-col items-center justify-center gap-1 text-center text-xs sm:text-sm leading-tight font-light opacity-85 hover:opacity-100'>
                    <span className='w-full text-muted-foreground attempt-word-wrap'>
                        sfxPanel · VI:MP Pre-Alpha
                    </span>
                    <span className={cn(
                        'w-full text-muted-foreground attempt-word-wrap',
                        window.txConsts.txaVersion.includes('-') && 'text-destructive-inline font-semibold',
                    )}>
                        tx: <strong>v{window.txConsts.txaVersion}</strong>
                        {' | '}
                        fx: <strong>b{window.txConsts.fxsVersion}</strong>
                    </span>
                </footer>
            ) : null}
        </aside>
    );
}
