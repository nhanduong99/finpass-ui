import { Paper } from '@mui/material';
import React from 'react';
import FppFooter from '../../shared/components/footer';
import FppHeader from '../../shared/components/header';

function OneColumnNarrow() {

    return (
        <div className="page-container">
            <FppHeader />
            <nav>
                <div className="content">
                    {/* Start Nav Content */}
                    <h3>Menu | Section | Goes | Here</h3>
                    {/* End Nav Content */}
                </div>
            </nav>
            <main>
                <div className="content narrow">
                    {/* Start Main Content */}
                    <Paper>
                        <div className="px-4 py-4">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus, dolorem cum quia non iure sint quo vel totam ipsum perspiciatis consequuntur? Eius cumque necessitatibus tempora aspernatur quos, obcaecati quo nihil tenetur sit? Possimus ex molestias accusantium alias! Quae repudiandae ut similique porro reiciendis provident obcaecati facilis animi aliquam fugit recusandae eum facere iusto ea, odio eligendi aliquid quo illum est! Temporibus animi fugiat, incidunt, harum quidem deserunt repellendus inventore expedita, adipisci vel provident alias itaque et praesentium sapiente dicta illum minima sit. Iusto tempore ea similique quas fugit impedit porro? Accusantium asperiores magni mollitia harum dolores quasi repellendus culpa aspernatur!
                        </div>
                    </Paper>
                    {/* End Main Content */}
                </div>
            </main>
            <FppFooter />
        </div>
    )
}

export default OneColumnNarrow;