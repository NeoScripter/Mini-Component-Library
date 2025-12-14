/* eslint-disable no-unused-vars */
import React from 'react';
import styled from 'styled-components';

import { COLORS } from '../../constants';
import VisuallyHidden from '../VisuallyHidden';

const SIZES = {
    small: {
        '--height': '8px',
        '--padding': '0px',
        '--radius': '4px',
    },
    medium: {
        '--height': '12px',
        '--padding': '0px',
        '--radius': '4px',
    },
    large: {
        '--height': '16px',
        '--padding': '4px',
        '--radius': '6px',
    },
};

const ProgressBar = ({ value, size }) => {
    const styles = SIZES[size];
    return (
        <Wrapper style={styles}>
            {' '}
            <VisuallyHidden>
                <label for="loadinglabel">Loading:</label>
                <progress
                    id="loadinglabel"
                    max="100"
                    min="0"
                    value={value}
                ></progress>
            </VisuallyHidden>
            <ProgressWrapper>
                <Progress
                    aria-hidden="true"
                    style={{
                        ...styles,
                        '--width': `${value}%`,
                    }}
                ></Progress>
            </ProgressWrapper>
        </Wrapper>
    );
};

const Wrapper = styled.div`
    width: 185px;
    padding: var(--padding);
    background-color: hsla(0, 0%, 50%, 0.15);
    box-shadow: inset 0px 2px 4px ${COLORS.transparentGray35};
    border-radius: var(--radius);
`;
const ProgressWrapper = styled.div`
    overflow: hidden;
    border-radius: 4px;
`;

const Progress = styled.div`
    width: var(--width);
    background-color: hsla(240, 80%, 60%, 1);
    height: var(--height);
`;

export default ProgressBar;
