import clsx from 'clsx';
import { Colors } from 'config/colors';
import { contact, ContactType } from 'config/contact';
import React, { memo } from 'react';
import { IconBaseProps } from 'react-icons';
import { FaLinkedinIn as LinkedinIcon } from 'react-icons/fa';
import { IoLogoGithub as GithubIcon } from 'react-icons/io';
import { SiGmail as MailIcon } from 'react-icons/si';
import { Maybe, Tuple } from 'types';

interface SocialIconsProps {
  className?: string;
}

function SocialIcons(props: SocialIconsProps): React.ReactElement {
  const { className } = props;

  return (
    <div className={clsx('mt-2 flex', className)}>
      {React.Children.toArray(Object.entries(contact.links).map(resolveIcon))}
    </div>
  );
}

function resolveIcon(entry: Tuple<string>): React.ReactNode {
  const [type, url] = entry;

  const props: IconBaseProps = {
    className: clsx(
      'icon cursor-pointer text-2xl mr-6',
      type === ContactType.github && 'dark:invert',
    ),
    color: Colors[type],
  };

  let icon: Maybe<React.ReactNode> = null;

  switch (type) {
    case ContactType.linkedin:
      icon = <LinkedinIcon {...props} />;
      break;

    case ContactType.github:
      icon = <GithubIcon {...props} />;
      break;

    case ContactType.email:
      icon = <MailIcon {...props} />;
      break;

    case ContactType.synvero:
      icon = (
        <svg
          viewBox='0 0 32 32'
          aria-hidden='true'
          className={clsx(props.className, 'h-6 w-6')}
        >
          <rect width='32' height='32' rx='7' fill='#1e4636' />
          <path
            d='M10 13.2c.2-2.3 2.2-3.8 6-3.8 3.4 0 5.7 1.2 5.7 3.1 0 4.3-11.4 2.4-11.4 7.2 0 2 2.2 3.5 5.8 3.5 3.7 0 6-1.4 6.1-3.5'
            fill='none'
            stroke='#f7f4ee'
            strokeWidth='2.15'
            strokeLinecap='round'
          />
        </svg>
      );
      break;

    default:
      break;
  }

  return (
    <a
      className='social-icons'
      href={url}
      aria-label={type}
      target='_blank'
      rel='noopener noreferrer'
    >
      {icon}
    </a>
  );
}

export default memo(SocialIcons);
